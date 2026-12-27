<?php
declare(strict_types=1);

class Modules_Betaloader_Navigation extends pm_Hook_Navigation
{
    public function getNavigation(): array
    {
        return [
            [
                'controller' => 'index',
                'action' => 'index',
                'label' => 'BetaLoader',
                'pages' => [
                    [
                        'controller' => 'index',
                        'action' => 'index',
                        'label' => 'Loader Status',
                    ],
                ],
            ],
        ];
    }
}
