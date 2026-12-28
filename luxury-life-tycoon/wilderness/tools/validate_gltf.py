import json,struct,sys
from pathlib import Path
for name in sys.argv[1:]:
    data=Path(name).read_bytes()
    magic,version,size=struct.unpack_from('<4sII',data)
    assert magic==b'glTF' and version==2 and size==len(data),name
    length,kind=struct.unpack_from('<I4s',data,12)
    assert kind==b'JSON'
    model=json.loads(data[20:20+length])
    assert model.get('meshes') and model.get('nodes'),name
    print(name, len(model['meshes']), 'meshes',len(data),'bytes')
