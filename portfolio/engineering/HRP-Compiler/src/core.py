import re

def compile_expr(source):
    tokens=re.findall(r'\d+|[+*()]|[^\s]',source); i=0; code=[]
    def take(t):
        nonlocal i
        if i<len(tokens) and tokens[i]==t: i+=1; return True
        return False
    def atom():
        nonlocal i
        if take('('):
            expr()
            if not take(')'): raise ValueError('missing closing parenthesis')
        elif i<len(tokens) and tokens[i].isdigit(): code.append(('PUSH',int(tokens[i]))); i+=1
        else: raise ValueError('expected integer')
    def term():
        atom()
        while take('*'): atom(); code.append(('MUL',None))
    def expr():
        term()
        while take('+'): term(); code.append(('ADD',None))
    expr()
    if i!=len(tokens): raise ValueError('unexpected token')
    return code

def execute(code):
    stack=[]
    for op,arg in code:
        if op=='PUSH': stack.append(arg)
        elif op in ('ADD','MUL'):
            b,a=stack.pop(),stack.pop(); stack.append(a+b if op=='ADD' else a*b)
        else: raise ValueError('unknown opcode')
    if len(stack)!=1: raise ValueError('invalid bytecode')
    return stack[0]
