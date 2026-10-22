def get_value(dd,key):
    if ((key in dd) == True):
        return dd[key]
    return None

sample_dict = {1:2, 2:3}
key = 2
value = get_value(sample_dict, key)
print(value)
key = 3
value = get_value(sample_dict, key)
print(value)