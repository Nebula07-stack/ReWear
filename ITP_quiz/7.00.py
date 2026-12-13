import math

class Circle:

    def __init__(self, r):
        ### the first requirement is done for you
        self.radius = r

    def get_perimeter(self):
        perimeter = 2*math.pi*self.radius
        return perimeter

    def get_area(self):
        area = math.pi*self.radius**2
        return area

a = Circle(5.0)
print(a.radius)
print(a.get_perimeter())
print(a.get_area())