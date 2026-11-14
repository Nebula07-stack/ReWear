import math

x = 0
def y(x):
    return math.sin(x) - x**2

x0 = 0.75
x1 = 0.80
x2 = x1 - y(x1) / ((y(x1) - y(x0)) / (x1 - x0) )

while(round(x1, 9) != round(x2, 9)):
    print(x0, x1, x2)
    x0 = x1
    x1 = x2
    x2 = x1 - y(x1) / ((y(x1) - y(x0)) / (x1 - x0) )

print(round(x2, 9))


word = 'Missisippi'
print((word.lower()))