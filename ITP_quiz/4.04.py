def clean_string(s):
    out = ""
    for char in s:
        if (char.isalpha() == True or char == ' '):
            out += char
    return out

print(clean_string("Hello. Are you there?!"))
print(clean_string("If you don’t take risks, you can’t create a future!"))