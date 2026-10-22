def is_prime(n):
    while(n >= 0):
        x = 0
        if(n == 2 or n == 1):
            return True
        elif(n == 0):
            return False
        for i in range(2, n):
            if(n % i == 0):
                x = False
                break
            else:
                x = True
        return x

print(is_prime(0))
print(is_prime(1))
print(is_prime(2))
print(is_prime(4))
print(is_prime(15))
print(is_prime(17))