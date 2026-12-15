pins.A1.setPull(PinPullMode.PullDown)

light.setBrightness(100)

forever(function () {
    if (pins.A1.digitalRead()) {
        // Les clés sont présentes
        light.setAll(0x00ff00)
    } else {
        // Les clés ne sont pas là
        light.setAll(0xff0000)
    }
})
