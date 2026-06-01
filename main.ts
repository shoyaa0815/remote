let pressed = false
radio.setGroup(81)
radio.setTransmitPower(7)
joystickbit.initJoystickBit()
basic.showLeds(`
    . # # # .
    # . . . .
    # # # # .
    . . . . #
    . # # # .
    `)
basic.forever(function () {
    // ต้องรีเซ็ตทุก loop
    if (joystickbit.getButton(joystickbit.JoystickBitPin.P12)) {
        radio.sendString("close")
        pressed = true
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P13)) {
        radio.sendString("up")
        pressed = true
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P14)) {
        radio.sendString("down")
        pressed = true
    } else if (joystickbit.getButton(joystickbit.JoystickBitPin.P15)) {
        radio.sendString("open")
        pressed = true
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.X) <= 200) {
        radio.sendString("right")
        pressed = true
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) >= 800) {
        radio.sendString("front")
        pressed = true
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.X) >= 800) {
        radio.sendString("left")
        pressed = true
    } else if (joystickbit.getRockerValue(joystickbit.rockerType.Y) <= 200) {
        radio.sendString("back")
        pressed = true
    } else if (input.buttonIsPressed(Button.A)) {
        radio.sendString("servo0")
        pressed = true
    } else if (input.buttonIsPressed(Button.B)) {
        radio.sendString("servo1")
        pressed = true
    } else {
        radio.sendString("stop")
    }
})
