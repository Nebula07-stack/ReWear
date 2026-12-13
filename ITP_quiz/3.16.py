def moving_average(ls):
    record = []
    for i in range(len(ls)):
        if(i > 1):
            average = (ls[i-2] + ls[i-1] + ls[i]) / 3 
            record.append(round(average, 1))     
    return record

data = [30.0, 20.0, 40.0, 50.0, 25.0, 70.0]
ma = moving_average(data)
print(ma)