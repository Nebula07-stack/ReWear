def compound_interest(amount, rate, periods, time):
    power = periods*time
    a = float(rate/periods)
    f = amount*(1 + a)**power
    return round(f, 3)

print ( compound_interest(1, 0.03, 1, 1) )
print ( compound_interest(1, 0.12 ,12, 1) )
print ( compound_interest(1, 1 ,1000, 1) )