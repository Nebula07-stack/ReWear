import turtle

t = turtle.Turtle() ##instantiate one object
u = turtle.Turtle() ##instantiate another object

## notice how the two objects behave differently and separately from each other.
t.shape('turtle')
t.penup()
t.forward(100)

u.penup()
u.left(90)
u.forward(100)

a = complex(3, 4 )
b = complex(1, 1 )
c = complex(2, -1)

c = a.conjugate()

print(c)

class Pokemon:
 
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp
 
my_pokemon = Pokemon('Pikachu', 100)
print(my_pokemon.name, my_pokemon.hp) 

import math # Line 1
class Coordinates:
 
    def __init__(self, x, y): # Line 4
        self.x = x # Line 5
        self.y = y # Line 6
 
    def get_distance(self): # Line 8
        r = self.x**2 + self.y**2 # Line 9
        return math.sqrt(r) # Line 10
 
point = Coordinates(3, 4) # Line 12
print(point.x, point.y, point.get_distance())

def tails(n):
    if n == 0:
        return 0
    else:
        return n + tails(n-1)

print(tails(10))

def factorial(x):
    if x == 0:
        return 1
    else:
        return x*factorial(x-1)

print(factorial(10))