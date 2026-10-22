def compound_interest(principal, rate, months ):
    total = principal
    for i in range(1, months+1):
        total = total*(1 + rate / 12)
    return round(total, 2)

value = compound_interest( 100, 0.05, 6)
print(value)

def regular_savings( deposit, rate, months):
    total = 0
    for i in range(1, months+1):
        total = (deposit + total)*(1 + rate / 12)
    return round(total, 2) 

### code to execute your function
value = regular_savings( 100, 0.05, 6)
print(value)