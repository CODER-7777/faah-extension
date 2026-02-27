const vscode = require('vscode');
const sound = require('sound-play');
const path = require('path');

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
    console.log('FAAAH Extension is now active on Windows!');

    // Use stable tasks API - fires when any task process ends (npm test, jest, etc.)
    const taskListener = vscode.tasks.onDidEndTaskProcess(event => {
        if (event.exitCode !== 0) {
            const soundPath = path.join(context.extensionPath, 'assets', 'fahhhhh.mp3');
            console.log(`Task "${event.execution.task.name}" failed (exit ${event.exitCode}). Playing FAAAH!`);
            sound.play(soundPath).catch(err => {
                console.error('Could not play sound:', err);
            });
        }
    });

    context.subscriptions.push(taskListener);

}

function deactivate() { }

module.exports = {
    activate,
    deactivate
};