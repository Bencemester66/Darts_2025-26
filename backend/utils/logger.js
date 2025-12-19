const chalk = require("chalk");

function printLogs(logType, message) {
    let style = chalk.white; 

    if (logType === "error") {
        style = chalk.bgRed.black.bold;
    } else if (logType === "warn") {
        style = chalk.bgYellow.black.bold;
    } else if (logType === "success") {
        style = chalk.bgGreen.black.bold;
    }

    console.log();
    console.log(style(` ${message} `));
    console.log();
}

module.exports = printLogs