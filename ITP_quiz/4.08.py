def uncompressed(s):
    a = list(s)
    word = ''
    for i in range(0, len(a), 2):
        word += int(a[i])*a[i+1]
    return word

print(uncompressed('1x1y'))
print(uncompressed('2a5b1c'))
print(uncompressed('1a1b2c'))
print(uncompressed('1a9b3b1c'))