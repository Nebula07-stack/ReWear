def match(ending, word):
    a = list(ending)
    b = list(word)
    if(a[-1] == b[-1]):
        return True
    return False

ending = 'nus'
word = 'parvenus' 
result = match(ending, word)
print(result)

ending = 'nus'
word = 'aviatrix'
result = match(ending, word)
print(result)

ending = 'lar'
word = 'agricolarum'
result = match(ending, word)
print(result)