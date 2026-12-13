def equation_of_line( point1, point2 ):
    point1_list = list(point1)
    point2_list = list(point2)
    a = point2_list[0] - point1_list[0]
    b = -(point2_list[1] - point1_list[1])
    c = point1_list[0]*(-b) - point1_list[1]*a
    return a,b,c


def reflect( point, eqn ):
    eqn_list = list(eqn)
    point_list = list(point)

    new_p_numerator = (point_list[0]*(eqn_list[0]**2 - eqn_list[1]**2)- 2*eqn_list[1]*(eqn_list[0]*point_list[1] + eqn_list[2]))
    new_p_denominator = eqn_list[0]**2 + eqn_list[1]**2
    new_p = new_p_numerator / new_p_denominator

    new_q_numerator = (point_list[1]*(eqn_list[1]**2 - eqn_list[0]**2)- 2*eqn_list[0]*(eqn_list[1]*point_list[0] + eqn_list[2]))
    new_q_denominator = eqn_list[0]**2 + eqn_list[1]**2
    new_q = new_q_numerator / new_q_denominator
    return new_p, new_q

def reflect_triangle(dd, point):
    new_dd = dd.copy()
    if((point in new_dd) == True):
        if(point == 'B'):
            equation = equation_of_line(new_dd['A'], new_dd['C'])
            new_dd['B'] = reflect(new_dd['B'], equation)
        elif(point  == 'C'):
            equation = equation_of_line(new_dd['A'], new_dd['B'])
            new_dd['C'] = reflect(new_dd['C'], equation)
        else:
            equation = equation_of_line(new_dd['B'], new_dd['C'])
            new_dd['A'] = reflect(new_dd['A'], equation)
    return new_dd

print(reflect( (1, -1) , (1, -1, 1) ))
## Case 1
dd = {'A': (1,2), 'B': (-3,4), 'C': (-1,2)}
d_new = reflect_triangle(dd, 'B')
print(d_new)

## Case 2
dd = {'A': (3,2), 'B': (0,0.5), 'C': (3,-3)}
d_new = reflect_triangle(dd, 'C')
print(d_new)
