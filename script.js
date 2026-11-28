{
    function update(){
        calculateDecToHex()
        rgbToMono()

        if (bright.checked == true){
            monochromatic(red, green, blue, "1", true, true)
            monochromatic(in1, in2, in3, "2", true, true)
        }else if (dark.checked == true){
            monochromatic(red, green, blue, "1", false, true)
            monochromatic(in1, in2, in3, "2", false, true)
        }else{
            monochromatic(red, green, blue, "1", true, false)
            monochromatic(in1, in2, in3, "2", true, false)
        }
    }
}


{
    // This function alongside checknum(x, y) its used to set the value
    // of both the slide bars and the number box alongside them
    function updateNumber(x, y){
        if (x.value === "") return;
        y.value = x.value
        update()
    }

    // This function is used to calculate the conversion to hexadecimal
    // and to calculate the inverted color
    function calculateDecToHex(){
        code1.value = "RGB(" + red.value + ", " + green.value + ", " + blue.value + ")"
        panel1.style.background = code1.value

        // we transform the decimal numbers to hexadecimal, eacg one its only 2 hexadecimal characters
        numredhex.value=(1*numred.value).toString(16).padStart(2, "0")
        numgreenhex.value=(1*numgreen.value).toString(16).padStart(2, "0")
        numbluehex.value=(1*numblue.value).toString(16).padStart(2, "0")

        code2.value = "#" + numredhex.value + numgreenhex.value + numbluehex.value

        red.style.accentColor = code2.value
        green.style.accentColor = code2.value
        blue.style.accentColor = code2.value

        // we calculate the distance to the half 255, since its noy
        // an integer, we have to intercalate between 127 and 128 depending
        // on if its before of after those 2
        //
        // Knowing the distance, we can invert the value easily
        // like the absolute of a number, but instead of the distance to 0
        // the distance to the half of 255
        if (red.value*1 <= 128) {
            in1.value = red.value*1 + ((128 - red.value*1)*2)-1
        }else{
            in1.value = 128 - (red.value*1 - 127)
        }

        if (green.value*1 <= 128) {
            in2.value = green.value*1 + ((128 - green.value*1)*2)-1
        }else{
            in2.value = 128 - (green.value*1 - 127)
        }

        if (blue.value*1 <= 128) {
            in3.value = blue.value*1 + ((128 - blue.value*1)*2)-1
        }else{
            in3.value = 128 - (blue.value*1 - 127)
        }

        panel2.style.background = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"

        // we calculate the hexadecimal value of the inverted color
        innumredhex=(1*in1.value).toString(16).padStart(2, "0")
        innumgreenhex=(1*in2.value).toString(16).padStart(2, "0")
        innumbluehex=(1*in3.value).toString(16).padStart(2, "0")

        code3.value = "RGB(" + in1.value + ", " + in2.value + ", " + in3.value + ")"
        code4.value = "#" + innumredhex + innumgreenhex + innumbluehex
    }

    // This function checks if the inputed number is either above 255
    // Or below 0
    // if so, it its replaced with either of those
    function checknum(x, y){
        if (Number(x.value) < Number(x.min) || x.value === ""){
            x.value = Number(x.min)
        }else if (Number(x.value) > Number(x.max)){
            x.value = Number(x.max)
        }

        updateNumber(x, y)
    }
}


{
    // This function is used to gradually transform a color to its 
    // grayscale value
    function rgbToMono(){
        greyscale_1.style.background = code1.value

        r = Number(red.value)
        g = Number(green.value)
        b = Number(blue.value)
        media = Math.floor((r + g + b) / 3)

        rdiv = r - media
        gdiv = g - media
        bdiv = b - media

        // we divide the divisor of the rgb value by the number of steps we want
        // in my case, 4 steps
        rexpo = Math.floor(rdiv / 4)
        gexpo = Math.floor(gdiv / 4)
        bexpo = Math.floor(bdiv / 4)

        // for every step, we substract the rgb value by the rgb exponent
        greyscale_2.style.background = "RGB(" + (r - rexpo*1) + "," + (g - gexpo*1) + "," + (b - bexpo*1) + ")"
        greyscale_3.style.background = "RGB(" + (r - rexpo*2) + "," + (g - gexpo*2) + "," + (b - bexpo*2) + ")"
        greyscale_4.style.background = "RGB(" + (r - rexpo*3) + "," + (g - gexpo*3) + "," + (b - bexpo*3) + ")"
        greyscale_5.style.background = "RGB(" + (r - rexpo*4) + "," + (g - gexpo*4) + "," + (b - bexpo*4) + ")"
    }

    // This function its used to calculate a monochromatic palette of
    // both the inputed color and the inverted color, from the darkest to the brightest
    function monochromatic(x, y, z, a, bright, fullness){
        document.getElementById("monochrome_1_" + a).style.background = "RGB(" + x.value + "," + y.value + "," + z.value + ")"

        var red = Number(x.value)
        var green = Number(y.value)
        var blue = Number(z.value)

        // we make the RGB values go from 0 to 1 instead of 0 to 255
        var red_range = red/255
        var green_range = green/255
        var blue_range = blue/255

        // we calculate the largest and tiniest value of the range
        // In order to make the palette, since RGB mixes the brightness of the color
        // in the 3 values, we will transform RGB to HSL
        // That way, we can change the luminosity (brightness) at our needs
        var maxnum = Math.max(red_range, green_range, blue_range)
        var minnum = Math.min(red_range, green_range, blue_range)
        var difference = maxnum - minnum

        var luminosity = (maxnum + minnum) / 2
        var saturation
        var hue


        // we calculate the saturation, if the difference between the biggest value and the tinies its 0
        // aka all 3 RGB values are the same
        // saturation its equal to 0
        // to avoid dividing 0/0 later, we also set the hue to 0
        //
        // If the difference its not 0, then the closer the luminosity gets to 0.5, the closer s gets to 1
        // the furthest luminosity its from 0.5, either being closer to 0 or to 1
        // the closer s gets to 0
        //
        // This means, the closer the luminosity gets to 0.5, the more color there is
        // the furthest it is, then there is less color and more black or white 
        if (difference === 0){
            saturation = difference
            hue = 0
        }else{
            saturation = difference / (1 - Math.abs((luminosity * 2) - 1))

            if (maxnum === red_range){
                hue = 60 * (((green_range - blue_range) / difference) % 6)
            }else if (maxnum === green_range){                                  // Imagine the colors to be in a circle which is divided in 3 sectors, red green and blue respectively
                hue = 60 * (((blue_range - red_range) / difference) + 2)        // This piece of codes tells us 2 things, which sector of the circle the inputed color is
            }else{                                                              // And in which direction it is deviating
                hue = 60 * (((red_range - green_range) / difference) + 4)
            }
        }

        if (bright === true){
            // This is also for the step size, we do 5 instead of 4 this time because the last
            // step its always white
            var luminosity_factor = -((luminosity*100)/5)
        }else{
            var luminosity_factor = (luminosity*100)/5
        }

        document.getElementById("monochrome_2_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 1)) + "%)"
        document.getElementById("monochrome_3_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 2)) + "%)" 
        document.getElementById("monochrome_4_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 3)) + "%)"
        document.getElementById("monochrome_5_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)-(luminosity_factor * 4)) + "%)"
        
        document.getElementById("monochrome_7_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 4)) + "%)"
        document.getElementById("monochrome_7_" + a).hidden = fullness
        document.getElementById("monochrome_8_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 3)) + "%)"
        document.getElementById("monochrome_8_" + a).hidden = fullness
        document.getElementById("monochrome_9_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 2)) + "%)"
        document.getElementById("monochrome_9_" + a).hidden = fullness
        document.getElementById("monochrome_10_" + a).style.background = "HSL(" + hue + "," + saturation*100 + "%," + ((luminosity*100)+(luminosity_factor * 1)) + "%)"
        document.getElementById("monochrome_10_" + a).hidden = fullness
    }
}


{
    function copyToClipboard(x){
        navigator.clipboard.writeText(x.style.background);
    }
}