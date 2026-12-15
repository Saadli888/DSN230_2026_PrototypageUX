pins.A1.setPull(PinPullMode.PullDown)
light.setBrightness(100)
let lastState = 0

forever(function () {
    let currentState = pins.A1.digitalRead()

    if (currentState) {
        light.setAll(0x00ff00)
        if (lastState == 0) {
            music.playTone(784, 100)
            music.playTone(988, 150)
        }
    } else {
        light.setAll(0xff0000)
    }

    lastState = currentState
    pause(50)
})
