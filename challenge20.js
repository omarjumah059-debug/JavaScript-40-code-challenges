function start() {
    console.log("Starting");
}

function stop() {
    console.log("Stopping");
}

function pause() {
    console.log("Pausing");
}

let command = "start";

switch (command) {
    case "start":
        start();
        break;

    case "stop":
        stop();
        break;

    case "pause":
        pause();
        break;

    default:
        console.log("unknown");
}