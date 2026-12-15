light.setBrightness(100)

forever(function () {
    if (input.lightLevel() > 20) {
        light.setAll(0xff0000)
        music.playTone(523, 200)
    } else {
        light.clear()
        music.stopAllSounds()
    }
    pause(50)
})
