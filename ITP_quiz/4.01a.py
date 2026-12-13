def reverse(s):
    out = []
    for i in range(len(s)):
        out.append(s[-i-1])
    out = ''.join(out)
    return out

result = reverse('I choose you')
print(result)