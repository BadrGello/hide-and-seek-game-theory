import numpy as np
from scipy.optimize import linprog
class   computer:
    def __init__(self,role,matrix):
        self.role=role
        self.matrix= np.array(matrix)
        if self.role=="seeker":
            self.matrix = -1*self.matrix

    def convertMatrixToLp(self):
        n=len(self.matrix)
        z=[0]*(n+1)
        z[0]=-1
        b=[0]*n
        b_eq=[1]
        a_eq=[[0]]
        a=[]
        for i in range(n):
            a.append([1])
            for j in range(n):
                a[i].append(-self.matrix[j][i])
        bounds=[(None,None)]
        for i in range(n):
            a_eq[0].append(1)
            bounds.append((0,None))
        print(f"z {z}")
        print(f"A {a}")
        print(f"b {b}")
        print(f"AEq {a_eq}")
        print(f"bEq {b}")
        print(f"bounds {bounds}")
        res = linprog(z, A_ub=a, b_ub=b, A_eq=a_eq, b_eq=b_eq, bounds=bounds, method='highs')
        print(res)

cp=computer("hider",[[3,-1,-3],[-2,4,-1],[-5,-6,2]])
cp.convertMatrixToLp()