from picamzero import Camera
import os

home_dir = os.environ['HOME'] #get the location of your home directory
filename = "lab_test_image"
filepath = f"{home_dir}/Desktop/{filename}.jpg"
cam = Camera()

### missing code

cam.start_preview()
cam.take_photo(filepath) #save the image to your desktop
print("Image saved to", filepath)
cam.stop_preview()
