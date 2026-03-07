# Viewsnap Calculator
This is a small website to calculate viewsnaps for the game Portal!

**Keep in mind that you need 2 viewsnaps or more if you want to go horizontally AND vertically**

## How it works
It simply gets the values that you input and does this math
```js
Math.abs((current angle - desired angle) / m_yaw | m_pitch)
```

## How to use the website
Go to **https://smitedreal.github.io/Viewsnap-Calculator/** and input
the angle on which you start when doing the viewsnap, and then the angle
you want to have after doing the viewsnap.

## What do i do in-game
***[Source Speedrun Tools](https://mikes.software/sst/) RECOMMENDED***

in-game, open the developer console and type in:
```
bind viewsnapName "sensitivity <number>"
```
With the Source Speedrun Tools plugin, this can be made better:
```
bind viewsnapName "m_rawinput 1; sensitivity <number>; sst_mouse_factor 20"
```

For more information about Source Speedrun Tools, read the description
on the https://mikes.software/sst/ website.