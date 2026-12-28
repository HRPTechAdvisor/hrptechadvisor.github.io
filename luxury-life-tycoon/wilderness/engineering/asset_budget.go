package main
import ("encoding/json";"fmt";"os")
type Asset struct { Name string; Triangles int; Bytes int }
func main(){var a []Asset;if err:=json.NewDecoder(os.Stdin).Decode(&a);err!=nil{fmt.Fprintln(os.Stderr,err);os.Exit(1)};for _,v:=range a{if v.Triangles<0||v.Bytes<0||v.Triangles>30000||v.Bytes>8000000{fmt.Fprintln(os.Stderr,"asset budget exceeded:",v.Name);os.Exit(1)}};fmt.Println("asset budgets passed")}
