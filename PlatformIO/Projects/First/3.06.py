import math

def sum_of_series(n):
    S = 0
    for i in range(1, n+1):
        S += 1/i**2 
    return S
    
def fraction_of_pisq(s):
    frac = s / ((math.pi)**2 / 6)
    return frac
    
def terms_required(p):
    n = 0
    frac = 0
    while(frac < p):
        n += 1
        x = sum_of_series(n)
        frac = fraction_of_pisq(x)
    return n

solution = sum_of_series(6)
print(solution)
fraction = fraction_of_pisq(1.5)
print(fraction)
n_terms = terms_required(0.9)
print(n_terms)
