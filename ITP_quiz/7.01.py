import math

class Coordinates:

    def __init__(self, x, y):
        self._x = x
        self._y = y

    def get_x(self):
        return self._x 

    def get_y(self):
        return self._y

    def get_distance(self):
        distance = math.sqrt(self._x**2 + self._y**2)
        return distance

    def translate(self, dx, dy):
        new_x = self._x + dx
        new_y = self._y + dy
        return Coordinates(new_x, new_y)

c = Coordinates(2, 1)
print(c.get_x(), c.get_y()) 
print(c.get_distance())
print(c.translate(2, 2).get_distance())