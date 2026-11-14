class Oven:

    def __init__(self):
        self.temperature = 25
        self.is_cooking = False

    def start_cooking(self):
        self.temperature = 200
        self.is_cooking = True

    def end_cooking(self):
        self.temperature = 25
        self.is_cooking = False

    def get_status(self):
        if (self.is_cooking == True):
            return 'COOKING 200'
        return 'READY 25' 

o = Oven()
o.start_cooking()
print(o.get_status())
o.end_cooking()
print(o.get_status())

