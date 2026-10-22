face_value = 100
price = 97
time_in_years = 0.5
r = (face_value/price)**(1/time_in_years) - 1
print(r)

import turtle
x = 0
n = 8 #sides
angle = 360 / n
t = turtle.Turtle()
t.color("red")
t.fillcolor("blue")
t.speed(1)
t.begin_fill()
for i in range(n):
    x += x + angle
    t.position()
    (0.00, 0.00)
    t.forward(100)
    t.left(angle)
    t.heading()
    int(x)

t.end_fill()