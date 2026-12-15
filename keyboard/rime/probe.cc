#include <rime_api.h>
#ifdef BIZIC_TEST_LOADER
#include "native/loader.hpp"
#endif
#include <iostream>
#include <string>
using namespace std;
int main(int argc,char** argv) {
 const bool all=argc==4 && string(argv[3])=="--all";
 const bool deploy=argc==4 && string(argv[3])=="--deploy";
 const bool schemas=argc==4 && string(argv[3])=="--schemas";
 const bool first_menu=argc==4 && string(argv[3])=="--first-menu";
 if(argc!=3 && !all && !deploy && !schemas && !first_menu)return 2;
 RimeApi* a=rime_get_api();
 RIME_STRUCT(RimeTraits,t);
 t.shared_data_dir=argv[1]; t.user_data_dir=argv[2]; t.app_name="rime.bizic";
 t.min_log_level=2;t.log_dir="";
#ifdef BIZIC_TEST_LOADER
 if(!initializeBizicTest(a,&t))return 4;
#else
#ifdef BIZIC_NATIVE
 const char* mods[]={"default","bizic",nullptr};
#else
 const char* mods[]={"default","lua",nullptr};
#endif
 t.modules=mods;
 a->setup(&t);a->initialize(&t);
#endif
 if(deploy){
   cout<<"librime "<<a->get_version()<<", lua="<<!!a->find_module("lua")
       <<", bizic="<<!!a->find_module("bizic")<<endl;
   if(a->start_maintenance(true))a->join_maintenance_thread();
   a->finalize();
   return 0;
 }
 if(schemas){
   RimeSchemaList list{};
   bool ok=a->get_schema_list(&list);
   if(ok){
     for(size_t i=0;i<list.size;i++)
       cout<<list.list[i].schema_id<<"\t"<<list.list[i].name<<endl;
     a->free_schema_list(&list);
   }
   a->finalize();
   return ok?0:5;
 }
 auto s=a->create_session();
 if(first_menu){
   bool ok=s && a->process_key(s,0xffc1,0); // F4 on a fresh profile
   RIME_STRUCT(RimeContext,menu);
   if(a->get_context(s,&menu)){
     const char* names[]={"毕兹语·音标","毕兹语·音标·汉查土","毕兹语·IPA 直打"};
     ok=ok && menu.menu.num_candidates>=3;
     for(int i=0;i<menu.menu.num_candidates;i++){
       string text=menu.menu.candidates[i].text;
       cout<<i+1<<" "<<text<<endl;
       if(i<3 && text!=names[i])ok=false;
     }
     a->free_context(&menu);
   }else ok=false;
   a->destroy_session(s);a->finalize();
   return ok?0:6;
 }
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
     a->process_key(s,k,((k>='A'&&k<='Z')||k=='?')?1:0);
     RIME_STRUCT(RimeCommit,c);
     if(a->get_commit(s,&c)){out+=c.text;a->free_commit(&c);}
   };
   for(auto k:input){
     if(k=='<')key(0xff08);       // BackSpace
     else if(k=='>')key(0xff09);  // Tab
     else if(k==']')key(0xff54);  // Down
     else if(k=='[')key(0xff52);  // Up
     else key(k);
   }
   RIME_STRUCT(RimeContext,ctx);
   cout<<schema<<" "<<input;
   if(all){
     RimeCandidateListIterator it{};
     if(a->candidate_list_begin(s,&it)){
       while(a->candidate_list_next(&it)){
         auto c=it.candidate;cout<<"\t"<<c.text<<"|"<<(c.comment?c.comment:"");
       }
       a->candidate_list_end(&it);
     }
   }else if(a->get_context(s,&ctx)){
     for(int i=0;i<ctx.menu.num_candidates;i++){
       auto c=ctx.menu.candidates[i];cout<<"\t"<<c.text<<"|"<<(c.comment?c.comment:"");
     }
     a->free_context(&ctx);
   }
   key(' ');cout<<"\t="<<out<<endl;
 }
 a->destroy_session(s);a->finalize();
}
