light.setBrightness(80)

forever(function () {
    if (input.pinA1.isPressed()) {
        // Do
        light.setAll(0x800080)
        music.playTone(262, 150)
    } else if (input.pinA7.isPressed()) {
        // Mi
        light.setAll(0x0000ff)
        music.playTone(330, 150)
    } else if (input.pinA3.isPressed()) {
        // Sol
        light.setAll(0x00ff00)
        music.playTone(392, 150)
    } else if (input.pinA4.isPressed()) {
        // Do aigu
        light.setAll(0xff69b4)
        music.playTone(523, 150)
    } else {
        light.clear()
    }
    pause(20)
})
