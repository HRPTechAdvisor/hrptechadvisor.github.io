from collections import deque

def binary_search(values, target):
    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2
        if values[mid] < target: lo = mid + 1
        else: hi = mid
    return lo if lo < len(values) and values[lo] == target else -1

def merge_sort(values):
    if len(values) < 2: return list(values)
    mid = len(values)//2
    a,b=merge_sort(values[:mid]),merge_sort(values[mid:]); out=[]; i=j=0
    while i<len(a) and j<len(b):
        if a[i]<=b[j]: out.append(a[i]); i+=1
        else: out.append(b[j]); j+=1
    return out+a[i:]+b[j:]

def shortest_path(graph, start, end):
    queue=deque([(start,[start])]); seen={start}
    while queue:
        node,path=queue.popleft()
        if node==end: return path
        for child in graph.get(node,[]):
            if child not in seen: seen.add(child); queue.append((child,path+[child]))
    return None
