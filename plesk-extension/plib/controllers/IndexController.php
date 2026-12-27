<?php
declare(strict_types=1);

class IndexController extends pm_Controller_Action
{
    public function init(): void
    {
        parent::init();
        $this->view->pageTitle = 'BetaLoader (v1.0.05)';
    }

    public function indexAction(): void
    {
        $this->view->handlers = $this->runCtlJson('status');
    }

    public function checkUpdateAction(): void
    {
        $this->_helper->viewRenderer->setNoRender(true);
        $this->_helper->layout->disableLayout();
        $res = $this->runCtl('check-update');
        $payload = json_decode(trim($res['output']), true);
        if (is_array($payload)) {
            $out = ['ok' => $res['ok']] + $payload;
        } else {
            $out = [
                'ok' => false,
                'latest_version' => '',
                'installed_versions' => [],
                'update_available' => false,
                'release_url' => '',
                'error' => $res['error'] !== '' ? $res['error'] : 'Unable to parse update response',
            ];
        }
        $this->getResponse()
            ->setHeader('Content-Type', 'application/json; charset=utf-8')
            ->setBody((string) json_encode($out));
    }

    public function installAction(): void
    {
        $bin = trim((string) $this->getRequest()->getParam('binary', ''));
        if ($bin !== '') {
            $this->emitCtlAction('install-bin', [$bin]);
            return;
        }
        $this->emitCtlAction('install');
    }

    public function updateAction(): void
    {
        $this->emitCtlAction('update');
    }

    public function uninstallAction(): void
    {
        $bin = trim((string) $this->getRequest()->getParam('binary', ''));
        if ($bin !== '') {
            $this->emitCtlAction('uninstall-bin', [$bin]);
            return;
        }
        $this->emitCtlAction('uninstall');
    }

    private function emitCtlAction(string $action, array $extraArgs = []): void
    {
        $this->_helper->viewRenderer->setNoRender(true);
        $this->_helper->layout->disableLayout();
        $res = $this->runCtl($action, $extraArgs);
        $this->getResponse()
            ->setHeader('Content-Type', 'application/json; charset=utf-8')
            ->setBody((string) json_encode($res));
    }

    private function runCtl(string $action, array $extraArgs = []): array
    {
        $allowed = ['status', 'check-update', 'install', 'update', 'uninstall', 'install-bin', 'uninstall-bin'];
        if (!in_array($action, $allowed, true)) {
            return ['ok' => false, 'output' => 'Invalid action', 'error' => 'Invalid action'];
        }
        if (in_array($action, ['install-bin', 'uninstall-bin'], true)) {
            $bin = (string) ($extraArgs[0] ?? '');
            if (!preg_match('#^(/opt/plesk/php/8\.[1-6]/bin/php|/usr/local/lsws/lsphp8[1-6]/bin/(lsphp|php))$#', $bin)) {
                return ['ok' => false, 'output' => '', 'error' => 'Geçersiz PHP ikili yolu.'];
            }
            $args = [$action, $bin];
        } else {
            $args = [$action];
        }
        try {
            $call = pm_ApiCli::callSbin('betaguardctl', $args);
            return [
                'ok' => ((int) ($call['code'] ?? 1)) === 0,
                'output' => (string) ($call['stdout'] ?? ''),
                'error' => (string) ($call['stderr'] ?? ''),
            ];
        } catch (Throwable $e) {
            return ['ok' => false, 'output' => '', 'error' => $e->getMessage()];
        }
    }

    private function runCtlJson(string $action): array
    {
        $res = $this->runCtl($action);
        if (!$res['ok'] || trim($res['output']) === '') {
            return [];
        }
        $decoded = json_decode($res['output'], true);
        return is_array($decoded) ? $decoded : [];
    }
}
