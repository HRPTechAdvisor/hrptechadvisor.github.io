from dataclasses import dataclass
@dataclass(frozen=True)
class Result:
    name:str; passed:bool; error:str=''
def run(cases):
    results=[]
    for name,fn in cases.items():
        try: fn(); results.append(Result(name,True))
        except Exception as e: results.append(Result(name,False,f'{type(e).__name__}: {e}'))
    return results

def assert_equal(actual,expected):
    if actual!=expected: raise AssertionError(f'expected {expected!r}; got {actual!r}')
