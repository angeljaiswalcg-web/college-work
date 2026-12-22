
# 21
n=1
N=int(input())
while N>=n:
    print(n)
    n+=1    
# 22
n=1
N=int(input())
while N>=n:
    print(N)
    N-=1 
# 23
n=1
N=int(input())
while n<=N:
    if n%2==0:
     print(n) 
    n+=1
# 24
n=1
N=int(input())
while n<=N:
    if n%2!=0:
        print(n)
    n+=1    
# 25
K = int(input())
N = int(input())

i = K
while i <= N:
    print(i)
    i = i + K
# 2 6
val=1
n=int(input())
while val<=10:
    s=n*val
    print(f"{n} X {val} ={s}")
    val+=1
# 27
val=1
start=int(input())
step=int(input())
while val<=5:
    print(start)
    start+=step
    val+=1
# 28
n=int(input())
val=n
total=0
while val>=0:
    total+=val
    val-=1
print(total)
# 29
n=int(input())
val=n
total=0
while val>=0:
     if val%2==0:
      total+=val
     val-=1
print(total)
# 30
n=int(input())
val=n
total=0
while val>=0:
     if val%2!=0:
      total+=val
     val-=1
print(total)
# 31
price=20
quantity=4
total=0
count=1
while count<=quantity:
     total+=price
     count+=1
print(total) 
# 32
daily_saving=25
days=6
total=0
count=1
while count<=days:
     total+=daily_saving
     count+=1
print(total)
# 33
base=3
power=4
total=1
count=1
while count<=power:
     total*=base
     count+=1
print(total)
# 34
N=int(input())
result=1
while N>1:
    result*=N
    N-=1
print(result) 
# 35
start=int(input())
end=int(input())
total=0
while start<=end:
    total+=start
    start+=1
print(total) 
#36
N=int(input("Take a positive even integer N"))    
while (N-2)>0:
    N-=2
    print(N) 
    # 37
N=int(input())
while N>0:
    N//=2
    print(N)
    # 38
N=int(input())
step=0
while N>0:
     N-=3
     step+=1
print(step)
# 39
saved=int(input("saved:"))
daily_amount=int(input("daily amount:"))
target=int(input("target:"))
step=0
while  saved<=target:
   saved+=daily_amount
   step+=1
print(step)
#43
num=int(input())
reverse_number=0
while num>0:
    digit=num%10
    reverse_number*=digit
    num//=10
print(reverse_number)
#44
num=int(input())
reverse_number=1
while num>0:
    digit=num%10
    reverse_number*=digit
    num//=10
print(reverse_number)  
#46
N = int(input())
last = N % 10
first = N
while first >= 10:
    first //= 10
print("First digit:", first)
print("Last digit:", last) 
#47
import math 
n=int(input())
count=0
for i in range(int(math.log10(n)+1)):
    digit=n%10  
    if (digit%2==0):
        count+=1
print(count)        

       






    







