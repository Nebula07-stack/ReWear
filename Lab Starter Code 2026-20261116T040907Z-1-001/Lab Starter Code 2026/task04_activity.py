from sense_hat import SenseHat
from time import sleep
from picamzero import Camera
import os


s = SenseHat()
home_dir = os.environ['HOME'] #get the location of your home directory
filename = "lab_test_image"
filepath = f"{home_dir}/Desktop/{filename}.jpg"
cam = Camera() 

"""
TODO 04.1 Specify the RGB values of the colours that you want to use
"""
r = (255, 0, 0)
## and so on

"""
TODO 04.2 Use the RGB values specified to design your image
"""
pixel_image_A = [ r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r,
                  r, r, r, r, r, r, r, r]

pixel_image_B = []

"""
TODO 04.3 Increase this value to larger than one but below two.
See that you need to shake the SenseHat harder to change the image.
"""
threshold = 1.0

try:
    
    while True:
        #what data type is the variable acceleration?
        acceleration = s.get_accelerometer_raw()
        x = acceleration['x']
        y = acceleration['y']
        z = acceleration['z']

        x = abs(x)
        y = abs(y)
        z = abs(z)

        """
        TODO 04.4 
        If the acceleration exceeds the threshold
            display one image
            take a picture 
        else 
            display the other image
        """
        if x > threshold or y > threshold or z > threshold:
            pass
        else:
            pass

        """
        TODO 04.5 Display the acceleration values on the screen
        for troubleshooting purposes
        """
        
#If Ctrl + C is pressed, this is executed        
except KeyboardInterrupt:
    print("ending the script and clearing the LED")
    s.clear()
