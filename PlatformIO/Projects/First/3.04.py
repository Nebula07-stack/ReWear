def factorial(n):
    total = 1
    for i in range(1, n+1):
        total *= i
    return total 

def binomial_coefficient(n, k):
    numerator = factorial(n)
    denominator = factorial(k)*factorial(n-k)
    return int(numerator/denominator)

print( factorial(0) )
print( factorial(1) )
print( factorial(4) )

print( binomial_coefficient( 7, 3) )
print( binomial_coefficient( 7, 7) )