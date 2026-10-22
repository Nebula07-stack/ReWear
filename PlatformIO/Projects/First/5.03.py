def create_dictionary(fruits, prices):
    dic = {}
    length = len(fruits)
    if ( length == len(prices)):
        for i in range(length):
            dic[fruits[i]] = prices[i]
        return dic
    return None

f = ['apple', 'orange']
p = [0.43, 0.51]
dd = create_dictionary(f, p)
print(dd)
f = ['apple']
p = [0.43, 0.51]
dd = create_dictionary(f, p)
print(dd)