const { existsSync } = require('node:fs');
const { spawn, spawnSync } = require('node:child_process');
const { join } = require('node:path');

const projectRoot = join(__dirname, '..');
const testFile = 'Newautomation/Codegenerator3.spec.js';
const allureReport = join(projectRoot, 'allure-report');
const playwrightReport = join(projectRoot, 'playwright-report', 'index.html');
const allureReportIndex = join(allureReport, 'index.html');
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function run(command, args) {
  const isWindows = process.platform === 'win32';
  const result = spawnSync(
    isWindows ? 'cmd.exe' : command,
    isWindows ? ['/d', '/s', '/c', [command, ...args].join(' ')] : args,
    {
    cwd: projectRoot,
    stdio: 'inherit',
    shell: false,
    },
  );

  if (result.error) {
    console.error(result.error.message);
    return 1;
  }

  return result.status ?? 1;
}

const testStatus = run(npx, ['playwright', 'test', testFile]);

run(npx, ['allure', 'generate', '--output', 'allure-report']);

const edgePaths = [
  join(process.env.PROGRAMFILES || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  join(process.env['PROGRAMFILES(X86)'] || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  join(process.env.LOCALAPPDATA || '', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
];
const edge = edgePaths.find(existsSync);

if (!edge) {
  console.error('Microsoft Edge was not found, so the reports were not opened.');
} else {
  [playwrightReport, allureReportIndex].filter(existsSync).forEach((report) => {
    spawn(edge, [report], { detached: true, stdio: 'ignore' }).unref();
  });
}

process.exitCode = testStatus;
