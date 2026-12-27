<?php
declare(strict_types=1);

pm_Context::init('betaloader');
$application = new pm_Application();
$application->run();

