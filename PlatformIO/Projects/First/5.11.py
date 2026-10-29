def increase_value(sample_dict,key):
    if((key in sample_dict) == True):
        sample_dict[key] += 1
    return sample_dict

sample_dict = {1:2, 2:3}
key = 2
increase_value(sample_dict, key)
print(sample_dict)
dd2 = {7:10, 8:40}
key = 3
increase_value(dd2, key)
print(dd2)