def f3( d, key):
    d[key] = d[key] + 1
    return d

def f2( d, key):
    dd = d.copy()
    dd[key] = dd[key] + 1
    return dd

dvalues = {1:11, 2:33}
d3 = f3(dvalues, 2)
print(d3, dvalues, d3 is dvalues)
d2 = f2(dvalues,2)
print(d2, dvalues, d2 is dvalues)

dd = {"cat":12, "dog":6, "elephant":23}
dd["mouse"] = dd["cat"] + dd["dog"]
print(dd["mouse"])

dd = {"cat": 12, "dog": 6, "elephant": 23, "bear": 20}
keylist = list(dd.keys())
keylist.sort()
print(keylist)
print(keylist[3])

dd = {
    "Emma": 63194, 
    "Ray": 81194,
    "Norman": 22194
} 

for key, value in dd.items():
    print( key, value) 

    a = {1:2}
a.update({5:6})
a.update({3:4})
print('a', a)

b = {1:2}
b.update({3:4})
b.update({5:6})
print('b', b)

mrt = {
    "TEL" : "Thomson-East Coast Line", 
    "DTL" : "Downtown Line", 
    "NEL" : "North East Line", 
    "CCL" : "Circle Line", 
}
 
 
print( MRT["CCL"] ) # Line 9
print( mrt("NEL") ) # Line 11 