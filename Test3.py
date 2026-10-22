for i in range(4):
    print('apple', i)

for i in range(7, 11):
    print('naruto', i)

for i in range(1, 10, 2):
    print('maomao', i)

for i in range(63, 76):
    x = 1.65
    bmi = i / (x**2)
    print(round(bmi, 3))

a = 1
b = 2

a, b = b, a
print(a, b)

n = 6
for i in range(n): 
    print(i, end="")

total1 = 0
for i in range(4, 31):
    total1 += i
print(total1)

total2 = 0
for i in range(1, 23, 3):
    total2 += i
print(total2)

total3 = 0

for i in range(2, 15, 2):
    total3 += i**2
print(total3)

total4 = 0
for i in range(1, 7):
    total4 += 1 / i**2
print(total4)

total5 = 1
for i in range(1, 6):
    total5 *= i
print(total5)


total6 = 1
for i in range(1, 12, 2):
    total6 *= i
print(total6)

total7 = 1
for i in range(5, 0, -1):
    total7 *= i
print(total7)

value = int(input('Please enter an int, Enter -1 to quit\n'))

while( value != -1):
    if(value % 2 == 0):
        print('even')
        value = int(input('Please enter an int, Enter -1 to quit\n'))
    else:
        print('odd')
        value = int(input('Please enter an int, Enter -1 to quit\n'))

a = 's'
b = 'a'
print(a + b)