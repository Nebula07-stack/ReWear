from math import sqrt
def sequence(n):
    if( -3 <= n < -0.5):
        return None
    else:
        S = sqrt((2*n+1) / (n + 3))
        return round(S, 4)

print(sequence(-4.0))
print(sequence(-2.0))
print(sequence(0.0))
print(sequence(2.0))