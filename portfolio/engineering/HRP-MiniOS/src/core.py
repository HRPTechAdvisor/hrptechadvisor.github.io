from collections import deque

def schedule(tasks,quantum):
    if quantum<=0 or any(t<=0 for _,t in tasks): raise ValueError('positive durations required')
    queue=deque(tasks); clock=0; timeline=[]
    while queue:
        name,left=queue.popleft(); run=min(left,quantum)
        timeline.append((name,clock,clock+run)); clock+=run
        if left>run: queue.append((name,left-run))
    return timeline
