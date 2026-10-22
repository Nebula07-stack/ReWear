import matplotlib.pyplot as plt
x_0 =0
y_0 =45
h =0.0006
x_f =10 # the x at where we want to stop
x=[ x_0]
y=[ y_0]
while x[-1]< x_f:
    x.append (x[-1] + h)
    y.append (h*0.14*( 25 - y[-1]) + y[-1])

plt . plot (x, y, label = "h="+str(h))
plt . xlabel ('x - axis ') # naming the x axis
plt . ylabel ('y - axis ') # naming the y axis
plt . title ('y vs x') # giving a title to the graph
plt . legend () # show a legend on the plot
plt . show () # function to show the plot