#include <rime_api.h>
#include <iostream>
#include <string>
using namespace std;
int main(int argc,char** argv) {
 if(argc!=3)return 2;
 RimeApi* a=rime_get_api();
 RIME_STRUCT(RimeTraits,t);
 t.shared_data_dir=argv[1]; t.user_data_dir=argv[2]; t.app_name="rime.bizic";
 t.min_log_level=2;t.log_dir="";
#ifdef BIZIC_NATIVE
 const char* mods[]={"default","bizic",nullptr};
#else
 const char* mods[]={"default","lua",nullptr};
#endif
 t.modules=mods;
 a->setup(&t);a->initialize(&t);
 auto s=a->create_session();
 string schema,input;
 while(cin>>schema>>input){
   a->clear_composition(s);
   string target=schema;
#ifdef BIZIC_NATIVE
   target.replace(0,5,"bizic_native");
#endif
   if(!a->select_schema(s,target.c_str()))return 3;
   string out;
   auto key=[&](int k){
     a->process_key(s,k,(k>='A'&&k<='Z')?1:0);
     RIME_STRUCT(RimeCommit,c);
     if(a->get_commit(s,&c)){out+=c.text;a->free_commit(&c);}
   };
   for(auto k:input)key(k=='<'?0xff08:k);
   RIME_STRUCT(RimeContext,ctx);
   cout<<schema<<" "<<input;
   if(a->get_context(s,&ctx)){
     for(int i=0;i<ctx.menu.num_candidates;i++){
       auto c=ctx.menu.candidates[i];cout<<"\t"<<c.text<<"|"<<(c.comment?c.comment:"");
     }
     a->free_context(&ctx);
   }
   key(' ');cout<<"\t="<<out<<endl;
 }
 a->destroy_session(s);a->finalize();
}
