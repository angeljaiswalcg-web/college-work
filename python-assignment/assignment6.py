# 1
n = int(input())
for i in range(n):
    for j in range(n):
        print("*", end="")
    print()
    # 2
row=int(input())   
colmun=int(input())
for i in range(row):
    for j in range(colmun):
        print("*",end="")
    print()  
    #3
n=int(input())
for i in range(1,n+1):
    print("*" * i)
    # 4
    n=int(input())
s=""
for i in range(1,n+1):
    s+=str(i)
    print(s)

    #5
    n=int(input())
for i in range(1,n+1):
    print(str(i)*i)
    # 6
n=int(input())
ch=64
for i in range(1,n):
  ch+=i   
  print(chr(ch)*i)  
  ch=64
  #7
  

for i in range(1,n+1):
    print(str(i)*i)    
    #10
    n=int(input())
for i in range(n,0,-1):
    print("*" * i)



       