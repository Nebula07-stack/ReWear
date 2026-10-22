s = "biXtang is here"
a = s[1:4]
s = "bintang is"
new_s = s.replace("is", "onto")
print(new_s)
print(a[2])
print( "1.", len(s))
print( "2.", s[1] )
print( "3.", s[-1])
print( "4.", type(s))

result = ''
my_string = "The Quick Brown Fox"
for i in my_string:
    if i.isupper():
        result += i
print(result)

my_tuple = (1, 2, 3)
print(max(my_tuple))

s = "python rocks"
print (s[2] + s[-5])

my_str = "Never tell me the odds"
my_ls = my_str.split()
print( type( my_ls) )
print( "Number of elements:", len(my_ls) )
print( "Element 2", my_ls[2] )

menu = '{:s} {:<7.2f}'
print( menu.format('Apple', 0.8) )
print( menu.format('Banana', 1.2) )
print( menu.format('Cherry', 5) )

s = 'hippopotamus'
out = ""
for i in range(len(s)):
    c = s[i]
    if i % 2 == 1:
        out = out + c.upper()
    else:
        out = out + c
print(out)

a, b = [10, 20]
c, d, e = range(0,3)
print(a, d, e)

a = 13  

def testing(p):    
    print("apple", p)
out = testing(5)
print(type(out))
print(out)

x = lambda a : a + 10
print(x(5))
print(1.0 // 2)

a = 13  
print( a == 13 or 20  + "1" == 21   )
print(7 > 6, 'apple')
