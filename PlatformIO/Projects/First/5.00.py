def make_string(dd):
    string = ''
    string = dd['title'] + ' - ' + dd['genre']
    return string

dd = {'title': 'Interstellar', 'genre': 'Science Fiction'}
print( make_string(dd) )
dd = {'title': 'Spirited Away', 'genre': 'Anime'}
print( make_string(dd) )
dd = {'title': 'Cry Freedom', 'genre': 'Drama'}
print( make_string(dd) )