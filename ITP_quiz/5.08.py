def get_highest_value(dd):
    all_keys = list(dd.keys())
    key = all_keys[0]
    value = dd[all_keys[0]]
    for i in range(1, len(all_keys)):
        if(dd[all_keys[i]] > value):
            key = all_keys[i]
            value = dd[all_keys[i]]
    my_tuple = (key, value)
    return my_tuple

data = {'a': 123, 'b': 132, 'c': 95}
results = get_highest_value(data)
print(results)

