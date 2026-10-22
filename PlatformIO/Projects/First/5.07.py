def read_list(ls, reg_no, key):
    for i in range(len(ls)):
        dd = ls[i]
        if(dd['reg'] == reg_no and (key in dd) == True):
            return dd[key]
    return None
ls = [
  {'reg': '1234A', 'make':'Caelum', 'price': 24999}, 
  {'reg': '888B', 'make':'Noctis', 'price': 12499}, 
  {'reg': '365K', 'make':'Cloud', 'price': 7499},
  {'reg': '1043W', 'price': 2499}, 
  {'reg': '7422M', 'make': 'Lucis'} ]

result = read_list(ls, '888B', 'make')
print(result)
result = read_list(ls, '7422M', 'price')
print(result)
        