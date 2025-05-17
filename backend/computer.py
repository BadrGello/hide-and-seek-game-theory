import random
import numpy as np
from scipy.optimize import linprog
class   computer:
    def __init__(self,role,matrix):
        self.role=role
        self.matrix= np.array(matrix)
        if self.role=="seeker":
            self.matrix = -1*self.matrix
            self.matrix=self.matrix.T
        self.probabilities=[]       #it will has values after convertMatrixToLP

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
        res = linprog(z, A_ub=a, b_ub=b, A_eq=a_eq, b_eq=b_eq, bounds=bounds, method='highs')
        self.probabilities=res.x[1:]
        return{
            "z": z,
            "A": a,         #equations
            "b": b,
            "AEq": a_eq,    #equal equations
            "bEq": b,
            "bounds": bounds
        }
    
    def play(self):         #choose number from 1 to n
        n=len(self.matrix)
        choice = random.choices(range(1, n+1), weights=self.probabilities, k=1)[0]
        return  choice

cp=computer("hider",[[3,-1,-3],[-2,4,-1],[-5,-6,2]])
cp.convertMatrixToLp()
print(cp.play())