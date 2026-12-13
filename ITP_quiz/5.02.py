import math

def extract_data(dd,key):
    if((key in dd) == True):
        distance = dd.get(key)
        dis = math.sqrt(distance[0]**2 + distance[1]**2)
        return round(dis, 2)
    return None

dd = {'A': (1,2), 'B': (-3,4), 'C': (-1,2)}
key = 'A'
result = extract_data(dd, key)
print(result)
key = 'D'
result = extract_data(dd, key)
print(result)
