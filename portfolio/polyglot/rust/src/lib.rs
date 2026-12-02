const MAX_FRAME: usize = 65536;
#[derive(Debug, PartialEq)]
pub enum Error { Oversize, Truncated }
pub fn encode(payload: &[u8]) -> Result<Vec<u8>, Error> {
 if payload.len()>MAX_FRAME {return Err(Error::Oversize)}
 let mut out=Vec::with_capacity(4+payload.len());
 out.extend_from_slice(&(payload.len() as u32).to_be_bytes());out.extend_from_slice(payload);Ok(out)
}
pub fn decode(input: &[u8]) -> Result<(&[u8], &[u8]), Error> {
 let head=input.get(..4).ok_or(Error::Truncated)?;
 let n=u32::from_be_bytes(head.try_into().map_err(|_|Error::Truncated)?) as usize;
 if n>MAX_FRAME{return Err(Error::Oversize)}
 if input.len()<4+n{return Err(Error::Truncated)}
 Ok((&input[4..4+n],&input[4+n..]))
}
#[cfg(test)]mod tests{use super::*;
 #[test]fn roundtrip(){let a=encode(b"hello").unwrap();assert_eq!(decode(&a),Ok((&b"hello"[..],&b""[..])));}
 #[test]fn truncated(){assert_eq!(decode(&[0,0,0,3,1]),Err(Error::Truncated));}
 #[test]fn oversize(){assert_eq!(decode(&[0,1,0,1]),Err(Error::Oversize));}
 #[test]fn concatenated(){let mut a=encode(b"a").unwrap();a.extend(encode(b"b").unwrap());let (x,rest)=decode(&a).unwrap();assert_eq!(x,b"a");assert_eq!(decode(rest).unwrap().0,b"b");}
}
