import copy

odd = [0, 1] * 4
even = [1, 0] * 4
board = []

def mat(b):
    for i in b:
        print(i)

for i in range(8):
    if(i % 2 == 0):
        board.append(even)
    else:
        board.append(copy.copy(odd))

mat(board)
print(board[2][4])
print(board[-1])

count = 0

for i in range(len(board)):
    for j in range(len(board[i])):
        if(board[i][j] == 1):
            count += 1

print(count)

board[7][7] = 0.5
mat(board)

seats = [['X', '.', '.', 'X', '.'],  # row A
         ['.', '.', 'X', 'X', '.'],  # row B
         ['.', '.', '.', '.', 'X']]  # row C

rows = ['A', 'B', 'C']

b3 = seats[1][2]
if b3 != '.':
    print('Booked')
else:
    print('Not booked')

print(seats[-1])

seats2 = copy.deepcopy(seats)

seats[-1][0] = 'X'
seats[-1][1] = 'X'

for i in range(len(seats)):
    for j in range(len(seats[i])):
        print(seats[i][j])
    print('\n')

count = 0

for i in range(len(seats)):
    for j in range(len(seats[0])):
        if seats[i][j] == '.':
            count += 1

print(count)

for i in range(len(seats)):
    for j in range(len(seats[0])):
        if seats[i][j] == '.':
            print(rows[i]+str(j+1))

seats = seats2
mat(seats)