sgd_per_krw = 0.00095
print('**KRW** **SGD**')
for krw in range(1000, 5001, 500):
    converted = sgd_per_krw*krw
    converted = round(converted, 2)
    rate = f'{krw:7} {converted:7.2f}'
    print(rate)

quote = 'Whether you win or lost, looking back and learning from your experience is a part of life'
new_quote = quote.split()
length = len(new_quote[0])
longest = new_quote[0]
for char in range(len(new_quote)):
    if len(new_quote[char]) > length:
        length = len(new_quote[char])
        longest = new_quote[char]

print(longest)
import math

def height(w, h):
    the_height = math.sqrt((w/2)**2 + h**2)
    return the_height

def base_area(w):
    return w**2

def area_of_triangle(w, h):
    total = base_area(w)*0.5*height(w, h)
    return total

def total_area(w, h):
    area = base_area(w)**2 + 4*area_of_triangle(w, h)
    return area

print(total_area(3, 5))
