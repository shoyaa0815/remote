pressed = False
radio.set_group(81)
radio.set_transmit_power(7)
joystickbit.init_joystick_bit()
basic.show_leds("""
    . # # # .
    # . . . .
    # # # # .
    . . . . #
    . # # # .
    """)

def on_forever():
    global pressed
    # ต้องรีเซ็ตทุก loop
    if joystickbit.get_button(joystickbit.JoystickBitPin.P12):
        radio.send_string("close")
        pressed = True
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P13):
        radio.send_string("up")
        pressed = True
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P14):
        radio.send_string("down")
        pressed = True
    elif joystickbit.get_button(joystickbit.JoystickBitPin.P15):
        radio.send_string("open")
        pressed = True
    elif joystickbit.get_rocker_value(joystickbit.rockerType.X) <= 200:
        radio.send_string("right")
        pressed = True
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) >= 800:
        radio.send_string("front")
        pressed = True
    elif joystickbit.get_rocker_value(joystickbit.rockerType.X) >= 800:
        radio.send_string("left")
        pressed = True
    elif joystickbit.get_rocker_value(joystickbit.rockerType.Y) <= 200:
        radio.send_string("back")
        pressed = True
    elif input.button_is_pressed(Button.A):
        radio.send_string("servo0")
        pressed = True
    elif input.button_is_pressed(Button.B):
        radio.send_string("servo1")
        pressed = True
    else:
        radio.send_string("stop")
basic.forever(on_forever)
